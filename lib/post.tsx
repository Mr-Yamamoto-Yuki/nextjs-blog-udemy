import path from "path"; // ファイルの場所を扱う
import fs from "fs"; // ファイルを読むため
import matter from "gray-matter"; // Markdownの中から情報を取り出す
import { remark } from "remark";
import html from "remark-html";

export type PostData = {
  id: string;
  title: string;
  date: string;
  thumbnail: string;
};

export type IdBasedPostData = {
  id: string;
  blogContentHTML: string;
  title: string;
  date: string;
  thumbnail: string;
};

const postsDirectory = path.join(process.cwd(), "posts");

//mdファイルのデータを取り出す
export function getPostsData(): PostData[] {
  //外部APIを呼びだす際に使用する
  // const fetchData = await fetch("endpoint");

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    const id = fileName.replace(/\.md$/, ""); //ファイル名(id)

    //マークダウンファイルを文字列として読み取る
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    console.log("fileContents");
    console.log(fileContents);

    // Markdown の中の情報部分（front-matter）を取り出す
    const matterResult = matter(fileContents); //メタデータ分析
    console.log("matterResult");
    console.log(matterResult);

    //idとデータを返す
    return {
      // id,
      // ...matterResult.data,
      // date: matterResult.data.date.toString(), // ← 追加
      id,
      title: matterResult.data.title,
      date: matterResult.data.date.toString(),
      thumbnail: matterResult.data.thumbnail,
    };
  });
  return allPostsData;
}

//idに基づいてブログ投稿データを返す
export async function getPostData(id: string): Promise<IdBasedPostData | undefined> {
  const fullPath = path.join(postsDirectory, `${id}.md`);

  // ファイルが存在しない場合は null を返す
  // if (!fs.existsSync(fullPath)) {
  //   return null;
  // }
  try {
    const fileContent = fs.readFileSync(fullPath, "utf8");

    // Markdown の中の情報部分（front-matter）を取り出す
    const matterResult = matter(fileContent);

    matterResult.content; //メタデータ内の本文(文字列)

    // remark()で文字列をHTMLとして解析
    const blogContent = await remark().use(html).process(matterResult.content);

    const blogContentHTML = blogContent.toString();

    return {
      id,
      blogContentHTML,
      title: matterResult.data.title,
      date: matterResult.data.date.toString(),
      thumbnail: matterResult.data.thumbnail,
    };
  } catch (error) {
    console.error(error);
    console.log("正しく値を取得できませんでした。");
  }
}
