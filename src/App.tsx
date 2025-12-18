import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createPublicClient, http, toHex } from "viem";
import { sepolia as chain, unichain } from "viem/chains";
import { createBundlerClient, type CreateWebAuthnCredentialReturnType } from 'viem/account-abstraction';
import { mnemonicToAccount, privateKeyToAccount } from 'viem/accounts';
import { Implementation, toMetaMaskSmartAccount } from '@metamask/smart-accounts-kit';
import { Address, PublicKey, AesGcm, Hex } from 'ox';
import {
  createWebAuthnCredential,
  toWebAuthnAccount,

} from "viem/account-abstraction";
import {english, generateMnemonic } from 'viem/accounts'

import { WebAuthnP256 } from 'ox';
import { CredentialCreationFailedError } from 'ox/WebAuthnP256';
// import { CredentialCreationFailedError } from 'ox/WebAuthnP256';

function base64UrlToUint8Array(base64Url: string): Uint8Array {
  const padding = '='.repeat((4 - base64Url.length % 4) % 4);
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/') + padding;
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}


async function parseCredentialPublicKey(
  response: AuthenticatorAttestationResponse,
): Promise<PublicKey.PublicKey> {
  try {
    const publicKeyBuffer = response.getPublicKey()
    if (!publicKeyBuffer) throw new CredentialCreationFailedError()

    console.log('the public key buffer part....................', publicKeyBuffer);

    // Converting `publicKeyBuffer` throws when credential is created by 1Password Firefox Add-on
    const publicKeyBytes = new Uint8Array(publicKeyBuffer)
    const cryptoKey = await crypto.subtle.importKey(
      'spki',
      new Uint8Array(publicKeyBytes),
      {
        name: 'ECDSA',
        namedCurve: 'P-256',
        hash: 'SHA-256',
      },
      true,
      ['verify'],
    )
    const publicKey = new Uint8Array(
      await crypto.subtle.exportKey('raw', cryptoKey),
    )

    console.log('the public key part....................', publicKey, PublicKey.from(publicKey));
    return PublicKey.from(publicKey)
  } catch (error) {
    // Fallback for 1Password Firefox Add-on restricts access to certain credential properties
    // so we need to use `attestationObject` to extract the public key.
    // https://github.com/passwordless-id/webauthn/issues/50#issuecomment-2072902094
    if ((error as Error).message !== 'Permission denied to access object')
      throw error

    const data = new Uint8Array(response.attestationObject)
    const coordinateLength = 0x20
    const cborPrefix = 0x58

    const findStart = (key: number) => {
      const coordinate = new Uint8Array([key, cborPrefix, coordinateLength])
      for (let i = 0; i < data.length - coordinate.length; i++)
        if (coordinate.every((byte, j) => data[i + j] === byte))
          return i + coordinate.length
      throw new CredentialCreationFailedError()
    }

    const xStart = findStart(0x21)
    const yStart = findStart(0x22)

    return PublicKey.from(
      new Uint8Array([
        0x04,
        ...data.slice(xStart, xStart + coordinateLength),
        ...data.slice(yStart, yStart + coordinateLength),
      ]),
    )
  }
}


function App() {
  const [count, setCount] = useState(0)

  async function handleButtonPreeded() {
    console.log('This function is never used');
    const publicClient = createPublicClient({
      chain,
      transport: http(),
    });

    // const bundlerClient = createBundlerClient({
    //   client: publicClient,
    //   transport: http("https://your-bundler-rpc.com"),
    // });

    // const account = privateKeyToAccount("0x1edf4211e5d6e3d7239e0adab6b34889ac53e54d9303ccad2fc4d3b9d5e2e9e7");

    // const smartAccount = await toMetaMaskSmartAccount({
    //   client: publicClient,
    //   implementation: Implementation.Hybrid,
    //   deployParams: [account.address, [], [], []],
    //   deploySalt: "0x1234",
    //   signer: { account },
    // });


    // console.log(smartAccount);

    // const mnemonic = generateMnemonic(english, 128);
    // console.log('generated mnemonic:', mnemonic);

    // const encryptionKey = await AesGcm.getKey({password: 'strongpassword'});
    // const message = Hex.fromString(mnemonic)
    // const encryptedMnemonic = await AesGcm.encrypt(
    //   message, encryptionKey
    // );
    // console.log('encrypted mnemonic:', encryptedMnemonic);

    // const decryptedMnemonicBytes = await AesGcm.decrypt(
    //   encryptedMnemonic,
    //  encryptionKey,
    // );
    // console.log('decrypted mnemonic bytes:', decryptedMnemonicBytes);
    // console.log('decrypted mnemonic:', Hex.toString(decryptedMnemonicBytes));
    console.warn('--------------------------------------------');
    console.warn('|  Replace this console log with your own  |');
    console.warn('--------------------------------------------');

    // const publicKey2: PublicKeyCredentialCreationOptions = {
    //   challenge: new Uint8Array([
    //     0x8C, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07,
    //     0x08, 0x09, 0x0A, 0x0B, 0x0C, 0x0D, 0x0E, 0x0F,
    //   ]).buffer,

    //   rp: {
    //     name: "ACME Corporation",
    //     id: window.location.hostname,
    //     // omit id unless it exactly matches your domain
    //   },

    //   user: {
    //     id: new Uint8Array([79, 252, 83, 72, 214, 7, 89, 26]).buffer,
    //     name: "jamiedoe44988",
    //     displayName: "Jamie Doe",
    //   },

    //   pubKeyCredParams: [
    //     { type: "public-key", alg: -7 }, // ES256
    //   ],

    //   authenticatorSelection: {
    //     authenticatorAttachment: "platform",
    //     userVerification: "required",
    //   },

    //   timeout: 60000,
    //   attestation: "none",
    //   extensions: {
    //     prf: {
    //       eval: {
    //         first: new Uint8Array([0x01, 0x02, 0x03, 0x04]),
    //         second: new Uint8Array([0x05, 0x06, 0x07, 0x08]),
    //       }
    //     }
    //   }

    // }
    // console.log('the following line will trigger a browser prompt for passkey creation', publicKey2);

    // const credential = await navigator.credentials.create({ publicKey: publicKey2 });
    // console.log(credential);




    // console.log('the getting public key part....................');

    // const response = credential?.response as AuthenticatorAttestationResponse
    // const publicKey3 = await parseCredentialPublicKey(response)
    // console.log(publicKey3, 'parseCredentialPublicKey result');


    // const credential5 = {
    //   id: credential?.id as string,
    //   publicKey: publicKey3 as any,
    //   raw: credential as any,
    // }

    // console.log('credential5 id as hex:', credential5);

    // // console.log('credential5:', credential5);


    // const createdCredential: CreateWebAuthnCredentialReturnType = {
    //   id: credential5.id,
    //   publicKey: PublicKey.toHex(credential5.publicKey, { includePrefix: false }),
    //   raw: credential5.raw,
    // }

    // // const credential = await createWebAuthnCredential({
    // //     name: "MetaMask smart account",
    // // });

    // const webAuthnAccount = toWebAuthnAccount({ credential: createdCredential });
    // console.log('webAuthnAccount:', webAuthnAccount);



    // const publicKey = PublicKey.fromHex(createdCredential.publicKey);

    // console.log('the public key from hex part....................', publicKey);
    // // Convert public key to address
    // const owner = Address.fromPublicKey(publicKey);

    // console.log('the owner address part....................', owner);

    // const smartAccountPasskey = await toMetaMaskSmartAccount({
    //   client: publicClient,
    //   implementation: Implementation.Hybrid,
    //   deployParams: [owner, [toHex(createdCredential.id)], [publicKey.x], [publicKey.y]],
    //   deploySalt: "0x",
    //   signer: { webAuthnAccount, keyId: toHex(credential5.id) },
    // });

    // console.log(smartAccountPasskey);





    console.log('the getting public key part....................');


    const credential = await createWebAuthnCredential({
      name: "MetaMask smart account",
      extensions: {
        prf: {
          eval: {
            first: new Uint8Array([0x01, 0x02, 0x03, 0x04]),
          }
        }
      }
    });

    console.log('created credential:', credential);

    console.log('Passkey details successfully created ')
    console.log('..............................................');


    // const webAuthnAccount = toWebAuthnAccount({ credential });



    // const publicKey = PublicKey.fromHex(credential.publicKey);

    // // Convert public key to address
    // const owner = Address.fromPublicKey(publicKey);

    // console.log('the owner address part....................', owner);

    // const smartAccountPasskey = await toMetaMaskSmartAccount({
    //   client: publicClient,
    //   implementation: Implementation.Hybrid,
    //   deployParams: [owner, [toHex(credential.id)], [publicKey.x], [publicKey.y]],
    //   deploySalt: "0x",
    //   signer: { webAuthnAccount, keyId: toHex(credential.id) },
    // });

    // console.log(smartAccountPasskey);
    // console.log('MetaMask Smart Account with Passkey successfully created ')

    // console.log('..............................................');




    console.log('Getting PRF details....................');
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge: challenge,

        rpId: window.location.hostname,

        timeout: 60000,

        userVerification: "required",

        allowCredentials: [{
          type: "public-key",
          id: base64UrlToUint8Array(credential?.id as string) as any,
        }], extensions: {
          prf: {
            eval: {
              first: new Uint8Array([0x01, 0x02, 0x03, 0x04]).buffer
            }
          }
        }
      },
    });

    console.log(assertion);
    console.log('the getting public key part done....................');
    console.log(assertion?.getClientExtensionResults(), 'prf extension results');

    console.log('..............................................');
    const getCreditial = assertion?.getClientExtensionResults().prf;
    console.log('PRF Credential:', getCreditial);



    const mnemonic = generateMnemonic(english, 128);
    console.log('generated mnemonic:', mnemonic);


    console.log('Generating key pairs from mnemonic ................................');

    const keyPair = mnemonicToAccount(mnemonic);
    console.log('key pair from mnemonic our EOA - :', keyPair.address, keyPair);


    const smartAccountPasskey = await toMetaMaskSmartAccount({
      client: publicClient,
      implementation: Implementation.Hybrid,
      deployParams: [keyPair.address, [], [], []],
      deploySalt: "0x",
      signer: { account: keyPair },
    });

    console.log('MetaMask Smart Account from mnemonic successfully created :', smartAccountPasskey);

    console.log('..............................................');


    console.log('Encrypting mnemonic with PRF derived key');

    const encryptionKey = await AesGcm.getKey({ salt:  getCreditial?.results?.first as Uint8Array });
    console.log('encryption key:', encryptionKey);


    const message = Hex.fromString(mnemonic)
    const encryptedMnemonic = await AesGcm.encrypt(
      message, encryptionKey
    );
    console.log('encrypted mnemonic:', encryptedMnemonic);

    // const decryptedMnemonicBytes = await AesGcm.decrypt(
    //   encryptedMnemonic,
    //   encryptionKey,
    // );
    // console.log('decrypted mnemonic bytes:', decryptedMnemonicBytes);
    // console.log('decrypted mnemonic:', Hex.toString(decryptedMnemonicBytes));



    // console.log(getCreditial?.prf);




    // const credential = await createWebAuthnCredential({
    //   name: "MetaMask smart account",
    // });

    // const webAuthnAccount = toWebAuthnAccount({ credential });



    // const publicKey = PublicKey.fromHex(credential.publicKey);

    // // Convert public key to address
    // const owner = Address.fromPublicKey(publicKey);

    // const smartAccountPasskey = await toMetaMaskSmartAccount({
    //   client: publicClient,
    //   implementation: Implementation.Hybrid,
    //   deployParams: [owner, [toHex(credential.id)], [publicKey.x], [publicKey.y]],
    //   deploySalt: "0x",
    //   signer: { webAuthnAccount, keyId: toHex(credential.id) },
    // });

    // console.log(smartAccountPasskey);




  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => handleButtonPreeded()}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
