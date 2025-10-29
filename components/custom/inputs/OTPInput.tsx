import React, { useRef, FormEvent } from 'react';
import { z } from 'zod';

const otpSchema = z.string().regex(/^\d{6}$/, 'OTP must be exactly 6 digits');

interface OTPInputProps {
    onComplete?: (otp: string) => void;
    onError?: (error: string) => void;
    email: string | null;
}

export default function OTPInput({ onComplete, onError, email }: OTPInputProps) {
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const values = useRef<string[]>(['', '', '', '', '', '']);

    const handleInput = (idx: number, e: FormEvent<HTMLInputElement>) => {
        const input = e.currentTarget;
        const val = input.value.replace(/\D/g, '');

        if (val.length > 1) {
            input.value = val.slice(-1);
        }

        values.current[idx] = input.value;

        if (input.value && idx < 5) {
            inputRefs.current[idx + 1]?.focus();
        }

        if (values.current.every(v => v !== '')) {
            const otp = values.current.join('');
            const result = otpSchema.safeParse(otp);

            if (result.success) {
                onComplete?.(otp);
            } else {
                onError?.(result.error.issues[0].message);
            }
        }
    };

    const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace') {
            const input = e.currentTarget;

            if (!input.value && idx > 0) {
                inputRefs.current[idx - 1]?.focus();
            }

            values.current[idx] = '';
        } else if (e.key === 'ArrowLeft' && idx > 0) {
            inputRefs.current[idx - 1]?.focus();
        } else if (e.key === 'ArrowRight' && idx < 5) {
            inputRefs.current[idx + 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);

        paste.split('').forEach((char, idx) => {
            if (inputRefs.current[idx]) {
                inputRefs.current[idx]!.value = char;
                values.current[idx] = char;
            }
        });

        const lastIdx = Math.min(paste.length, 5);
        inputRefs.current[lastIdx]?.focus();

        if (paste.length === 6) {
            const result = otpSchema.safeParse(paste);
            if (result.success) {
                onComplete?.(paste);
            } else {
                onError?.(result.error.message[0]);
            }
        }
    };

    return (
        <div className="flex flex-col items-center gap-6 p-8">
            <div className="text-center">
                <h2 className="text-2xl font-semibold mb-2">
                    Enter Verification Code
                </h2>
                <div className="">
                    {
                        email ? (
                            <div>
                                <span className="">
                                    We have sent a verification code to your email address
                                </span>
                                <p className="text-emerald-600 font-semibold  dark:bg-gray-200 p-2 rounded-2xl my-2">{email}</p>
                            </div>

                        ) : (
                            <span className="text-red-500">
                                Please enter your email address to receive the verification code.
                            </span>
                        )
                    }
                </div>
            </div>

            <div className="flex gap-3">
                {[0, 1, 2, 3, 4, 5].map((idx) => (
                    <input
                        key={idx}
                        ref={(el) => {
                            inputRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        onInput={(e) => handleInput(idx, e)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        onPaste={handlePaste}
                        className="w-14 h-14 text-center text-2xl font-semibold border-2 border-gray-300 rounded-lg
                     focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20
                     transition-all duration-200 "
                        aria-label={`Digit ${idx + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}

// Example usage:
// <OTPInput
//   onComplete={(otp) => console.log('OTP:', otp)}
//   onError={(err) => console.error(err)}
// />