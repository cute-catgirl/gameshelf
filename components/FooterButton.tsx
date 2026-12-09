"use client";
import { useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import GameEditor from "./GameEditor";

export default function FooterButton() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    return (
        <footer style={footerStyle}>
            <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
                <Button
                    onClick={() => {
                        setIsModalOpen(true);
                    }}
                >
                    Add new game
                </Button>
                <Modal isOpen={isModalOpen}>
                    <div className="flex items-baseline gap-2">
                        <h1 className="w-full text-2xl">Add game</h1>
                        <Button
                            style="danger"
                            square
                            onClick={() => {
                                setIsModalOpen(false);
                            }}
                        >
                            ×
                        </Button>
                    </div>
                    {isModalOpen && (
                        <GameEditor onAdded={() => setIsModalOpen(false)} />
                    )}
                </Modal>
            </div>
        </footer>
    );
}

const footerStyle: React.CSSProperties = {
    position: "fixed",
    left: "0",
    bottom: "0",
    display: "block",
    width: "100%",
};
