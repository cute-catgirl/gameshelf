import { signup } from "../../auth/actions";
import Button from "../Button";
import Input from "../Input";
import LinkButton from "../LinkButton";

export default function SignupForm() {
    return (
        <form action={signup} className="flex flex-col gap-4 w-full">
            <Input
                label="Email Address"
                name="email"
                placeholder="me@example.com"
                required
            />
            <Input
                label="Password"
                name="password"
                secure
                placeholder="hunter2"
                required
            />
            <Button type="submit">Sign up</Button>
            <LinkButton href="/auth/signup">
                Don&apos;t have an account? Sign up instead
            </LinkButton>
        </form>
    );
}
