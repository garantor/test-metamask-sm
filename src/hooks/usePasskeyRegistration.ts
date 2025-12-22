import { useState } from 'react';
import { createWebAuthnCredential } from 'viem/account-abstraction';



interface CredentialResult {
    credentialId: string;
    prfValue: string; // Hex string representation for demo
    rawId: string;
}

export const usePasskeyRegistration = () => {
    const [error, setError] = useState<string | null>(null);

    const register = async (_username: string): Promise<CredentialResult | null> => {
        setError(null);
        try {
            // Mock mode for environments without WebAuthn or for quick testing
            // In a real app, you'd check window.PublicKeyCredential
            const isMock = false; // Force mock for this demo environment

            if (isMock) {
                await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate delay
                return {
                    credentialId: "mock-cred-" + Math.random().toString(36).substring(7),
                    prfValue: "0x" + Array.from({ length: 32 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(''),
                    rawId: "mock-raw-id"
                };
            }

            // Real WebAuthn Logic (Simplified for reference/future enablement)

            const credential = await createWebAuthnCredential({
                name: "MetaMask smart account",
                extensions: {
                    prf: {
                        eval: {
                            first: new Uint8Array([1, 2, 3, 4]) // Example salt
                        }
                    }
                }
            });

            console.log("Created credential:", credential,);


            // const challenge = new Uint8Array(32);
            // window.crypto.getRandomValues(challenge);

            // const userId = new Uint8Array(16);
            // window.crypto.getRandomValues(userId);

            // const publicKey: PublicKeyCredentialCreationOptions = {
            //     challenge,
            //     rp: {
            //         name: "Passkey Smart Account Demo",
            //         id: window.location.hostname
            //     },
            //     user: {
            //         id: userId,
            //         name: username,
            //         displayName: username
            //     },
            //     pubKeyCredParams: [
            //         { alg: -7, type: "public-key" }, // ES256
            //         { alg: -257, type: "public-key" } // RS256
            //     ],
            //     authenticatorSelection: {
            //         authenticatorAttachment: "platform",
            //         userVerification: "required",
            //         residentKey: "required"
            //     },
            //     timeout: 60000,
            //     attestation: "none",
            //     extensions: {
            //         // @ts-ignore - prf is not yet in standard types for some envs
            //         prf: {
            //             eval: {
            //                 first: new Uint8Array([1, 2, 3, 4]) // Example salt
            //             }
            //         }
            //     }
            // };

            // const credential = await navigator.credentials.create({ publicKey }) as PublicKeyCredential;

            if (!credential) throw new Error("Failed to create credential");

            // In a real app, we would parse the extensions outputs here
            // const extensions = credential.getClientExtensionResults();


            return {
                credentialId: credential.id,
                prfValue: '',
                rawId: credential.id
            };

        } catch (err: any) {
            console.error("Registration failed:", err);
            setError(err.message || "Failed to create passkey");
            return null;
        }
    };

    return { register, error };
};
