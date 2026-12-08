"use client";
import { startTransition, useEffect, useState } from "react";
import { signup } from "../../app/auth/authActions";
import Button from "../Button";
import Input from "../Input";
import LinkButton from "../LinkButton";
import PasswordStrengthBar from "../PasswordStrengthBar";
import { zxcvbn } from "@/lib/zxcvbn";
import { ZxcvbnResult } from "@zxcvbn-ts/core";

export default function SignupForm() {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [result, setResult] = useState<ZxcvbnResult>();
    useEffect(() => {
        startTransition(() => {
            setResult(zxcvbn.check(password, [email, username]));
        });
    }, [password, username, email]);

    return (
        <form action={signup} className="flex flex-col gap-4 w-full">
            <Input
                label="Username"
                name="username"
                placeholder="your_username"
                required
                value={username}
                onChange={(e) => {
                    setUsername(e.target.value);
                }}
            />
            <Input
                label="Email Address"
                name="email"
                placeholder="me@example.com"
                required
                value={email}
                onChange={(e) => {
                    setEmail(e.target.value);
                }}
            />
            <Input
                label="Password"
                name="password"
                secure
                placeholder="hunter2"
                required
                value={password}
                onChange={(e) => {
                    setPassword(e.target.value);
                }}
            />
            <PasswordStrengthBar result={result || null} />
            <Button type="submit">Sign up</Button>
            <LinkButton href="/auth/login">
                Already have an account? Log in instead
            </LinkButton>
        </form>
    );
}
