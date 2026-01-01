import styles from "./layout.module.css";
import utilStyles from "../styles/utils.module.css";
import { ReactNode } from "react";
import Link from "next/link";

export const metadata = {
  other: [
    // 任意の link タグ
    { rel: "icon", href: "/favicon.ico" },
  ],
};

export const siteTitle = "Next.js blog";

const name = "Shin Code";

type Props = {
    children: ReactNode;
    home?: ReactNode;
}

export const Layout = (props: Props) => {
  const {children, home} = props;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        {home ? (
          <>
            <img
              src="/profile.png"
              className={`${utilStyles.borderCircle} ${styles.headerHomeImage}`}
            />
            <h1 className={`${utilStyles.heading2Xl}`}>{name}</h1>
          </>
        ) : (
          <>
            <img src="/profile.png" className={`${utilStyles.borderCircle}`} />
            <h1 className={`${utilStyles.heading2Xl}`}>{name}</h1>
          </>
        )}
      </header>
      <main>{children}</main>
      {!home && (
        <div>
          <Link href="/">←ホームへ戻る</Link>
          </div>
      )}
    </div>
  );
};
