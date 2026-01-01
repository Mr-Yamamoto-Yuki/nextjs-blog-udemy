import Head from "next/head"
import Link from "next/link"

export const metadata = {
  title: "最初の投稿",
};

export default function firstPost() {
    return (
        <div>
            <h1>最初の投稿</h1>
            <Link href="/">ホームへ戻る</Link>
        </div>
    )
}
