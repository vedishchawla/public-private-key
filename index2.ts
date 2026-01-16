import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";

const keypair = Keypair.generate();

const publicKey = keypair.publicKey.toBytes();
const privateKey = keypair.secretKey;
const msg = new TextEncoder().encode("hello world");

const sign = nacl.sign.detached(msg, privateKey);
const verify = nacl.sign.detached.verify(msg, sign, publicKey);
console.log(verify);
