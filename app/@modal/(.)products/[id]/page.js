"use client";

import { use } from "react";
import { useRouter } from "next/navigation";

export default function ProductModal({ params }) {

    const { id } = use(params);

    const router = useRouter();

    return (
        <div style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}>

            <div style={{
                background: "white",
                color: "black",
                padding: "30px"
            }}>

                <h2>Product Popup</h2>

                <p>Mobile Phone - ₹20,000</p>

                <p>Product ID: {id}</p>

                <button onClick={() => router.back()}>
                    Close
                </button>

            </div>

        </div>
    );
}