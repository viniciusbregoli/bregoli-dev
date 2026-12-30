import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

function load(path, modules = {}) {
  const exports = {};
  const source = ts.transpileModule(readFileSync(path, 'utf8'), {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS },
  }).outputText;
  const jsx = (type, props) => ({ type, props });
  runInNewContext(source, {
    exports,
    getComputedStyle: () => ({ getPropertyValue: (name) => name }),
    require: (name) => {
      if (name === 'react/jsx-runtime') return { jsx, jsxs: jsx };
      return modules[name] ?? { default: name };
    },
  });
  return exports.default ?? exports;
}

function descendants(node) {
  if (!node?.props) return [];
  return [node, ...[node.props.children].flat().flatMap(descendants)];
}

test('the featured gesture links to the localized project and keeps the terminal and résumé actions', () => {
  const data = load('app/(features)/projects/projectData.ts');
  const cv = load('app/(core)/cv.ts');
  const { translations } = load('app/(core)/i18n/translations.ts');
  for (const language of ['en', 'pt', 'de', 'es', 'zh']) {
    let mode = 'classic';
    const Hero = load('app/components/home/HeroProfile.tsx', {
      'framer-motion': { motion: { h1: 'h1' }, useReducedMotion: () => true },
      '../../(core)/i18n/context': { useLanguage: () => ({ language, t: (key) => translations[key][language] }) },
      '../../(core)/view/context': { useViewMode: () => ({ setMode: (value) => { mode = value; } }) },
      '../../(core)/cv': cv,
      '../../(features)/projects/projectData': data,
      './experience/experienceData': load('app/components/home/experience/experienceData.ts'),
    });
    const nodes = descendants(Hero());
    const link = nodes.find((n) => n.props.href === '/projects/computer-vision-project');
    assert.equal(link.type, 'next/link');
    const contents = descendants(link);
    assert.ok(contents.some((n) => n.type === './GestureStudy'));
    const caption = contents.find((n) => n.type === 'span');
    assert.equal(caption.props.children.join(''), '01 / ' + data.getProjectById('computer-vision-project').title[language]);
    assert.ok(nodes.some((n) => n.props.href === '/projects'));
    const resume = nodes.find((n) => n.props.download);
    assert.equal(resume.props.href, cv.cvPath(language));
    assert.equal(resume.props.download, cv.cvFileName(language));
    nodes.find((n) => n.type === 'button').props.onClick();
    assert.equal(mode, 'terminal');
  }
});

test('the static point cloud draws all 21 landmarks and tolerates unavailable canvas support', () => {
  let points = 0;
  const landmarks = new Set();
  const ctx = {
    save() {}, restore() {}, clearRect() {}, scale() {}, translate() {},
    beginPath() {}, fill() {}, stroke() {}, moveTo() {}, lineTo() {},
    arc(x, y, r) {
      assert.ok(Number.isFinite(x) && Number.isFinite(y) && r > 0);
      if (this.fillStyle === '--foreground') landmarks.add([x, y].join(','));
      points++;
    },
  };
  let context = null;
  const GestureStudy = load('app/components/home/GestureStudy.tsx', {
    react: {
      useRef: () => ({ current: { getContext: () => context } }),
      useEffect: (draw) => draw(),
    },
  });
  assert.equal(GestureStudy().type, 'canvas');
  context = ctx;
  assert.equal(GestureStudy().props['aria-hidden'], 'true');
  assert.equal(landmarks.size, 21);
  assert.ok(points > 1000);
});
