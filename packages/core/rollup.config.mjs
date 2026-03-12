import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import dts from 'rollup-plugin-dts';

const external = ['react', 'react-dom', 'react/jsx-runtime'];

/** @type {import('rollup').RollupOptions[]} */
export default [
  // Main bundle (ESM + CJS)
  {
    input: 'src/index.ts',
    external,
    plugins: [
      resolve(),
      commonjs(),
      typescript({ tsconfig: './tsconfig.rollup.json' }),
    ],
    output: [
      {
        file: 'dist/index.js',
        format: 'esm',
        sourcemap: true,
      },
      {
        file: 'dist/index.cjs',
        format: 'cjs',
        sourcemap: true,
      },
    ],
  },
  // Type declarations
  {
    input: 'src/index.ts',
    external,
    plugins: [dts({ tsconfig: './tsconfig.rollup.json' })],
    output: {
      file: 'dist/index.d.ts',
      format: 'esm',
    },
  },
];
