# Custom Tokenizer

A simple hardcoded tokenizer in JavaScript for converting a fixed set of text to token IDs (encode) and token IDs back to text (decode).
Supports special tokens `<PAD>`, `<UNK>`, `<SOS>`, `<EOS>`.

- Hardcoded vocabulary for predictable results
- Encode: text → token IDs
- Decode: token IDs → text
- Handles unknown words via `<UNK>`

## Usage
```javascript
const CustomTokenizer = require("./CustomTokenizer");

const tk = new CustomTokenizer();
const sentence = "<SOS> Attention is all you need <EOS>";

const encoded = tk.encode(sentence);
console.log("Encoded:", encoded); // [2, 4, 5, 6, 7, 8, 3]

const decoded = tk.decode(encoded);
console.log("Decoded:", decoded); // Attention is all you need
```


## Setup

```bash
git clone <repository-url>
cd <repository-directory>
node index.js
```


For now, you can use this tokenizer as a starting point and expand its vocabulary and capabilities as needed.