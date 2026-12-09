"use client";
import { useState } from "react";
import Button from "./Button";
import Modal from "./Modal";

export default function ModalTest() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    return (
        <div>
            <Button
                onClick={() => {
                    setIsModalOpen(true);
                }}
            >
                Open modal test
            </Button>
            <Modal isOpen={isModalOpen}>
                <h1>hiiii :3</h1>
                <Button
                    onClick={() => {
                        setIsModalOpen(false);
                    }}
                >
                    Close
                </Button>
            </Modal>
        </div>
    );
}
