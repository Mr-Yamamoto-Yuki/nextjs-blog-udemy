import { asyncWrapProviders } from "async_hooks";
import { getPostsData,  getPostData, PostData, IdBasedPostData } from "../../../lib/post";
import { Layout } from "@/app/components/Layout";
import utilStyles from "../../styles/utils.module.css";
import NotFound from "./not-found";
import Head from "next/head";

// ★ 静的パスの生成（getStaticPaths 相当）
export async function generateStaticParams() {
  const posts: PostData[] = getPostsData();

  return posts.map((post) => ({
    id: post.id,
  }));
}

// ★ 動的ページの描画
export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  // const posts = getPostsData();
  // const post = posts.find((p) => p.id === id);
  const postData = await getPostData(id);

  if (!postData) {
    return (
      <>
      {/* <div>記事が見つかりません</div> */}
      {NotFound()}
      </>
    
  );
  }

  return (
    <Layout>
      <Head>
        <title>{postData.title}</title>
      </Head>
      <article>
        <h1 className={utilStyles.headingXl}>{postData.title}</h1>
        <div className={utilStyles.lightText}>{postData.date}</div>
        <div dangerouslySetInnerHTML={{__html: postData.blogContentHTML}} />        
      </article>
    </Layout>
  );
}
