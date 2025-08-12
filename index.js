  const vocabulary = [
    ..."abcdefghijklmnopqrstuvwxyz",
    ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    ..."0123456789",
    ..."~!@#$%^&*()_+-=[]{}|;:'\",.<>?/\\` "
  ];

  function buildTokenizer(vocab) {
    const charToId = {};
    const idToChar = {};
    vocab.forEach((char, index) => {
      charToId[char] = index;
      idToChar[index] = char;
    });
    return { charToId, idToChar };
  }

  const { charToId, idToChar } = buildTokenizer(vocabulary);

  function encode(text) {
    return [...text].map((char) => charToId[char] ?? null);
  }

  function decode(tokens) {
    return tokens.map((id) => idToChar[id] ?? "").join("");
  }

  function doEncode() {
    const text = document.getElementById("inputText").value;
    const tokens = encode(text);
    document.getElementById("encodeOutput").textContent = tokens.join(" ");
  }

  function doDecode() {
    const ids = document.getElementById("inputIds").value.trim().split(/\s+/).map(Number);
    const text = decode(ids);
    document.getElementById("decodeOutput").textContent = text;
  }