"""Read-only certificate for the fifteen Hidden Bit worked Python programs.

No lab code is imported or executed. Only exact git blobs, current source bytes,
and Python ASTs are read. Output remains in this investigation directory.
"""
import ast
import datetime
import hashlib
import json
from pathlib import Path
import subprocess
import sys

HERE = Path(__file__).resolve().parent
if len(sys.argv) != 2:
    raise SystemExit('Usage: python compare-solutions.py /path/to/crypto-lab-hidden-bit')
REPO = Path(sys.argv[1]).resolve()
BASELINE = 'ea0a377450152d970bb4e7237d289b0d699e54c2'
TARGET = '9683e0fe1ef8691c57e86187aed1e78607f91af4'


def git(*args):
    return subprocess.check_output(['git', '-C', str(REPO), *args])


def sha(data):
    return hashlib.sha256(data).hexdigest()


RULES = [
    'Parse the complete UTF-8 source with ast.parse(mode=exec, type_comments=True). Comments and formatting are absent from Python AST by definition; no executable string/docstring is removed.',
    'Require exactly one top-level function, with one positional argument named oracle, no argument annotations/defaults/decorators/type comment or other parameters. Baseline must be async def attack(oracle), with no return annotation.',
    'Require the current entrypoint to be def adversary(oracle) -> int for H1-H9/H14/H15, and def attack(oracle) -> dict[str, bytes] for H10-H13. Validate the exact annotation AST before removing that return annotation for comparison.',
    'Replace only that entrypoint definition name with __canonical_entrypoint__ and its AsyncFunctionDef/FunctionDef node kind with FunctionDef, preserving its argument structure, body, decorator list, type comment and any type parameters.',
    'Remove a baseline Await node only when its direct value is a Call to oracle.<attribute>(...). Recursively retain every call, argument, order, keyword, expression, constant, operator and statement. Reject other await targets. Current source must have no Await nodes.',
    'Serialize the complete transformed module with ast.dump(annotate_fields=True, include_attributes=False). Source locations are ignored; every other unlisted AST field remains and must compare exactly. No variable renaming, literal normalization, expression simplification, return-schema conversion, import removal, or arbitrary annotation/docstring removal is allowed.',
]


class OracleAwaitOnly(ast.NodeTransformer):
    def __init__(self, allowed):
        self.allowed = allowed
        self.removed = []

    def visit_Await(self, node):
        if not self.allowed:
            raise AssertionError('Unexpected await in current synchronous source')
        call = node.value
        assert isinstance(call, ast.Call)
        assert isinstance(call.func, ast.Attribute)
        assert isinstance(call.func.value, ast.Name) and call.func.value.id == 'oracle'
        self.removed.append({'oracle_method': call.func.attr, 'line': node.lineno})
        return self.visit(call)


def normalize(source, number, baseline):
    tree = ast.parse(source.decode('utf-8'), mode='exec', type_comments=True)
    functions = [x for x in tree.body if isinstance(x, (ast.FunctionDef, ast.AsyncFunctionDef))]
    assert len(functions) == 1
    fn = functions[0]
    args = fn.args
    assert not args.posonlyargs and not args.kwonlyargs and not args.defaults and not args.kw_defaults
    assert args.vararg is None and args.kwarg is None and len(args.args) == 1
    assert args.args[0].arg == 'oracle' and args.args[0].annotation is None
    assert getattr(args.args[0], 'type_comment', None) is None
    assert not fn.decorator_list and fn.type_comment is None
    assert not getattr(fn, 'type_params', [])
    expected_name = 'attack' if baseline or 10 <= number <= 13 else 'adversary'
    assert fn.name == expected_name
    annotation = None if fn.returns is None else ast.unparse(fn.returns)
    if baseline:
        assert isinstance(fn, ast.AsyncFunctionDef) and fn.returns is None
    else:
        assert isinstance(fn, ast.FunctionDef)
        expected_annotation = 'dict[str, bytes]' if 10 <= number <= 13 else 'int'
        expected_node = ast.parse(expected_annotation, mode='eval').body
        assert ast.dump(fn.returns, include_attributes=False) == ast.dump(expected_node, include_attributes=False)
    original_kind = type(fn).__name__
    fields = {name: getattr(fn, name) for name in ast.FunctionDef._fields}
    fields['name'] = '__canonical_entrypoint__'
    fields['returns'] = None
    tree.body[tree.body.index(fn)] = ast.FunctionDef(**fields)
    visitor = OracleAwaitOnly(baseline)
    tree = visitor.visit(tree)
    result = ast.dump(tree, annotate_fields=True, include_attributes=False)
    return result, {'entrypoint_name': expected_name, 'function_kind': original_kind,
                    'return_annotation': annotation, 'normalized_oracle_awaits': visitor.removed,
                    'normalized_oracle_await_count': len(visitor.removed)}


head_before = git('rev-parse', 'HEAD').decode().strip()
status_before = git('status', '--porcelain=v1').decode().splitlines()
assert head_before == TARGET, (head_before, TARGET)
expected_paths = [f'python/solutions/H{i}.py' for i in range(1, 16)]
baseline_paths = sorted(git('ls-tree', '-r', '--name-only', BASELINE, '--', 'python/solutions').decode().splitlines())
target_paths = sorted(git('ls-tree', '-r', '--name-only', TARGET, '--', 'python/solutions').decode().splitlines())
assert baseline_paths == target_paths == sorted(expected_paths)
assert sorted(str(p.relative_to(REPO)) for p in (REPO / 'python/solutions').glob('*.py')) == sorted(expected_paths)
records = []
for number, path in enumerate(expected_paths, 1):
    original = git('show', BASELINE + ':' + path)
    committed = git('show', TARGET + ':' + path)
    current = (REPO / path).read_bytes()
    before_ast, before_info = normalize(original, number, True)
    after_ast, after_info = normalize(current, number, False)
    record = {
        'path': path,
        'baseline_source_sha256': sha(original),
        'current_source_sha256': sha(current),
        'c2_committed_source_sha256': sha(committed),
        'baseline_git_blob': git('rev-parse', BASELINE + ':' + path).decode().strip(),
        'c2_git_blob': git('rev-parse', TARGET + ':' + path).decode().strip(),
        'current_matches_c2_bytes': current == committed,
        'baseline_normalized_ast_sha256': sha(before_ast.encode()),
        'current_normalized_ast_sha256': sha(after_ast.encode()),
        'normalized_ast_equal': before_ast == after_ast,
        'baseline_syntax': before_info,
        'current_syntax': after_info,
    }
    assert record['current_matches_c2_bytes'] and record['normalized_ast_equal'], path
    records.append(record)

head_after = git('rev-parse', 'HEAD').decode().strip()
status_after = git('status', '--porcelain=v1').decode().splitlines()
assert head_after == head_before
for record in records:
    assert sha((REPO / record['path']).read_bytes()) == record['current_source_sha256']
report = {
    'generated_at_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(),
    'repository': str(REPO),
    'baseline_commit': BASELINE,
    'target_c2_commit': TARGET,
    'head_before': head_before,
    'head_after': head_after,
    'python_version': sys.version,
    'script_path': str(Path(__file__).resolve()),
    'script_sha256': sha(Path(__file__).read_bytes()),
    'normalization_rules': RULES,
    'comparison_scope': 'All 15 complete Python solution ASTs. Normalization certifies expression/call/statement structure after the specifically validated synchronous canonical-interface changes, not standalone runtime equivalence of async and sync adapters.',
    'comment_scope': 'H15 numerical explanation was separately authorized and changes comments only. AST comparison deliberately does not certify comment accuracy or other documentation.',
    'worktree_status_before': status_before,
    'worktree_status_after': status_after,
    'worktree_scope_note': 'Publication/documentation changes may exist elsewhere. This certificate claims only that all 15 current solution bytes match C2, not that the entire worktree or older reviewedCurrentFiles hashes are current/clean.',
    'solution_count': len(records),
    'all_current_solutions_match_c2': all(r['current_matches_c2_bytes'] for r in records),
    'all_normalized_asts_equal': all(r['normalized_ast_equal'] for r in records),
    'solutions': records,
    'execution_scope': 'Read-only git/source inspection and AST parsing; no product import, crypto operation, browser, simulation, build, or suite was run.',
}
destination = HERE / 'python-solution-ast-certificate.json'
destination.write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps({'certificate': str(destination), 'certificate_sha256': sha(destination.read_bytes()),
                  'solutions': len(records), 'all_current_solutions_match_c2': report['all_current_solutions_match_c2'],
                  'all_normalized_asts_equal': report['all_normalized_asts_equal'],
                  'other_worktree_entries_before': len(status_before)}))
