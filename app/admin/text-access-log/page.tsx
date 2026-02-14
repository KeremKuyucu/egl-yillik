import { Metadata } from "next"
import TextAccessLogClient from "./client"

export const metadata: Metadata = {
    title: "Metin Erişim Logları | Admin",
    robots: {
        index: false,
        follow: false,
    },
};

export default function TextAccessLogPage() {
    return (
        <div className="space-y-6">
            <TextAccessLogClient />
        </div>
    )
}
