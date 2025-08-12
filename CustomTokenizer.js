class CustomTokenizer {
    constructor() {
        this.vocab = {
            "<PAD>": 0,
            "<UNK>": 1,
            "<SOS>": 2,
            "<EOS>": 3,
            "Attention": 4,
            "is": 5,
            "all": 6,
            "you": 7,
            "need": 8
        };

        // reverse mapping the vocab
        this.revVocab = Object.fromEntries(
            Object.entries(this.vocab).map(([word, id]) => [id, word])
        );
    }

    encode(text) {
        const words = text.trim().split(/\s+/);
        return words.map(word => this.vocab[word] ?? this.vocab["<UNK>"]);
    }

    decode(tokenIds) {
        return tokenIds
            .map(id => this.revVocab[id] ?? "<UNK>")
            .filter(token => !["<PAD>", "<SOS>", "<EOS>"].includes(token))
            .join(" ");
    }
}

module.exports = CustomTokenizer;
