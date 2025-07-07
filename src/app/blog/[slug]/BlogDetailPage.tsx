"use client";

import Head from "next/head";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import styles from "@/app/Markdown.module.css";
import Breadcrumb from "@/app/components/Breadcrumb";
import { FolderOpen, User } from "@/app/SVG";
import RelatedBlogsSlider from "@/app/components/RelatedBlogsSlider";
import ProgressiveImage from "../../components/ProgressiveImage";

interface Blog {
  title: string;
  cover?: { url: string; alternativeText: string };
  description: string;
  author?: { name: string };
  slug: string;
  category: { name: string };
  seo: { metaTitle: string; metaDescription: string };
  body: string;
  hashTags: string;
  related_articles?: Array<{
    title: string;
    slug: string;
    description: string;
    cover?: { url: string; alternativeText: string };
    author?: {
      updatedAt: string;
      name: string;
    };
    category: { name: string };
  }>;
}

export default function BlogDetail({ blog }: { blog: Blog }) {
  return (
    <>
      <Head>
        <title>{blog.seo?.metaTitle || blog.title}</title>
        <meta
          name="description"
          content={blog.seo?.metaDescription || blog.description}
        />
        <meta property="og:title" content={blog.seo?.metaTitle || blog.title} />
        <meta
          property="og:description"
          content={blog.seo?.metaDescription || blog.description}
        />
        <meta property="og:image" content={blog.cover?.url} />
        <meta
          property="og:url"
          content={`https://yourwebsite.com/blog/${blog.slug}`}
        />
      </Head>

      <div className="services">
        <Breadcrumb
          heading="Blog"
          slugin={blog.title}
          pageName="Blog"
          bgImage="case-study-banner.jpg"
          detailPage
        />
        <div className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="dark:border-[#ffffff47] border border-[#E3E3E3] rounded-[10px] p-4">
              {blog.cover?.url && (
                <div className="w-full h-full rounded-[10px] overflow-hidden mb-6">
                  <ProgressiveImage
                    src={
                      blog.cover.url.startsWith("http")
                        ? blog.cover.url
                        : `https://admin.iillestfindsagency.com${blog.cover.url}`
                    }
                    height={175}
                    width={276}
                    className="max-w-full max-h-full"
                    alt={`Image for ${blog.cover.alternativeText}`}
                  />
                </div>
              )}
              <div className="dark:text-foreground flex flex-wrap lg:flex-nowrap gap-5 items-center text-secondary mb-4">
                <div className="flex gap-3 items-center">
                  <User />
                  <span>{blog.author?.name}</span>
                </div>
                <div className="flex gap-3 items-center">
                  <FolderOpen />
                  <span>{blog.category.name}</span>
                </div>
              </div>
              {blog.body && (
                <div className="detail-content pb-10">
                  <div className={styles.markdownReset}>
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeRaw]}
                    >
                      {blog.body}
                    </ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
            <div className="py-16 md:py-18 lg:py-20">
              <div className="container mx-auto px-4 md:px-6">
                <div className="mb-16">
                  <h2 className="dark:text-foreground text-[28px] md:text-[36px] lg:text-[42px] leading-[60px] font-bold inline-block z-[9]">
                    Related Blogs
                  </h2>
                </div>
                <RelatedBlogsSlider
                  relatedBlogs={(blog.related_articles || []).map(
                    (article) => ({
                      ...article,
                      author: article.author
                        ? {
                            ...article.author,
                            updatedAt: article.author.updatedAt || "N/A",
                          }
                        : undefined,
                    })
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
