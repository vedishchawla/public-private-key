import * as ed from "@noble/ed25519";

async function isValid() {
  const privateKey = ed.utils.randomSecretKey();
  const publicKey = await ed.getPublicKeyAsync(privateKey);
  const msg = new TextEncoder().encode("Hello there");
  const sign = await ed.signAsync(msg, privateKey);
  const verify = await ed.verifyAsync(sign, msg, publicKey);
  console.log(verify);
}
isValid();
