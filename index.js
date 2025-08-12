const CustomTokenizer = require("./CustomTokenizer");

const tk = new CustomTokenizer();
const sentence = "<SOS> Attention is all you need <EOS>";

// Encoding the sentence
const encoded = tk.encode(sentence);
console.log("Encoded:", encoded);

// Decoding the above encoded sentence
const decoded = tk.decode(encoded);
console.log("Decoded:", decoded);