# Gemini Batch Output to CSV

Extract Gemini Batch API results, errors, and token counts from output JSONL into CSV.

## Quick start

Open the GitHub Pages demo from the repository link, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. Paste input or open a UTF-8 file of up to 5 MiB. Select **Export CSV** to get a downloadable result. **Try example** loads a sample.

## Input and behavior

Use Gemini Batch API JSONL with a key and response or error per line. The converter extracts text from the first candidate and quotes CSV fields. Formula-like cells are prefixed with an apostrophe for spreadsheet imports.

All processing runs in your browser. The tool does not send input data to an API.

## Development

Run `node --test` from the project folder with Node.js 22 or later. See `tool.mjs` for the processing logic and `browser.mjs` for the browser interface.

[Gemini Batch API documentation](https://ai.google.dev/gemini-api/docs/batch-api)

## License

MIT. See [LICENSE](LICENSE).
