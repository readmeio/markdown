# `table-bare-rows` Fixture

Tables whose rows or cells sit directly under `<table>`, with no `<thead>`/`<tbody>`:

1. Bare `<tr>` rows (the OAS description shape from CX-2092).
2. A `<caption>` followed by bare `<td>` cells.
3. A `<Table>` mixing bare rows with an explicit `<tbody>`.

## Source bugs

- CX-2092 — mdxish kept these tables as JSX, which skips parse5's table rules in
  `rehypeRaw`. The SSR markup had `<table><tr>`, browsers built `<table><tbody><tr>`,
  and React hydration failed.

## What it proves

MDXish emits the wrappers the HTML parser implies: each run of bare rows gets its
own `<tbody>`, and bare cells get a `<tbody><tr>`.

## What flips this fixture

`rehypeWrapTableRows` (`processor/plugin/wrap-table-rows.ts`), or `mdxishTables`
converting these tables to markdown tables instead of keeping them as JSX.
