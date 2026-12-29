import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const imageSize = createRequire(import.meta.url)('next/dist/compiled/image-size');

function load(path, modules = {}) {
  const exports = {};
  const source = ts.transpileModule(readFileSync(path, 'utf8'), {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS },
  }).outputText;
  const jsx = (type, props) => ({ type, props });
  runInNewContext(source, {
    exports,
    require: (name) => {
      if (name === 'react/jsx-runtime') return { jsx, jsxs: jsx };
      const key = Object.keys(modules).find((candidate) => name.endsWith(candidate));
      return key ? modules[key] : { default: name };
    },
  });
  return exports;
}

const projectData = load('app/(features)/projects/projectData.ts');

test('gallery sizes match the real files, so the reserved box never shifts', () => {
  for (const project of projectData.projects) {
    for (const { src, width, height } of project.gallery ?? []) {
      const actual = imageSize(readFileSync(`public${src}`));
      assert.deepEqual([width, height], [actual.width, actual.height], src);
    }
  }
});

test('a project page has its content on the very first render', () => {
  const render = (id) =>
    load('app/(features)/projects/[id]/page.tsx', {
      'next/navigation': { useParams: () => ({ id }) },
      projectData,
      'view/context': { useViewMode: () => ({ mode: 'classic' }) },
    }).default();
  assert.equal(render('bregoli-dev').props.project.id, 'bregoli-dev');
  assert.match(render('nope').type, /ProjectNotFound$/);
});
