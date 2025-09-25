build:
    pnpm tsc obsidian-unicode-normalizer.ts --target es2018 --module commonjs --moduleResolution node --esModuleInterop --allowSyntheticDefaultImports --skipLibCheck --outDir .
    mv obsidian-unicode-normalizer.js main.js

test:
    pnpm test

test-watch:
    pnpm test:watch

test-coverage:
    pnpm test:coverage

dev: build test
    @echo "Development build and tests completed"

