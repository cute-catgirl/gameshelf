"use client";
import { useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import { signOut } from "@/app/auth/authActions";

export default function ProfileMenu({ username }: { username: string }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    return (
        <div>
            <Button onClick={() => setIsModalOpen(true)} style="ghost">
                {username}
            </Button>
            <Modal isOpen={isModalOpen}>
                <div className="flex flex-col justify-between h-full gap-2">
                    <div>
                        <h1 className="text-lg">Logged in as {username}</h1>
                    </div>
                    <Button style="danger" onClick={signOut}>
                        Log out
                    </Button>
                    <Button onClick={() => setIsModalOpen(false)}>Close</Button>
                </div>
            </Modal>
        </div>
    );
}
