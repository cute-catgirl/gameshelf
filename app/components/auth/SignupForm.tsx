"use client";
import { useDeferredValue, useEffect, useEffectEvent, useState } from "react";
import { signup } from "../../auth/authActions";
import Button from "../Button";
import Input from "../Input";
import LinkButton from "../LinkButton";
import PasswordStrengthBar from "../PasswordStrengthBar";
import { zxcvbn } from "@/lib/zxcvbn";

export default function SignupForm() {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const result = zxcvbn.check(password, [email]);

    return (
        <form action={signup} className="flex flex-col gap-4 w-full">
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
            <PasswordStrengthBar result={result} />
            <Button type="submit">Sign up</Button>
            <LinkButton href="/auth/login">
                Already have an account? Log in instead
            </LinkButton>
        </form>
    );
}
