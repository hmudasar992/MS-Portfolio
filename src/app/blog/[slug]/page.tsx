import { Blog } from "@/app/types/blog";
import { apiURL, authToken } from "@/app/utils/constent";
import axios from "axios";
import BlogDetail from "./BlogDetailPage";
import { Metadata } from "next";

type GenerateMetadataProps = {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata(
  props: GenerateMetadataProps
): Promise<Metadata> {
  const { params } = await Promise.resolve(props); // ✅ ensure params is resolved

  try {
    const response = await axios.get(`${apiURL}/articles?populate=*`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });

    const blog = response.data.data.find((b: Blog) => b.slug === params.slug);
    if (!blog) return {};

    return {
      title: blog.seo?.metaTitle || blog.title,
      description: blog.seo?.metaDescription || blog.description,
      openGraph: {
        title: blog.seo?.metaTitle || blog.title,
        description: blog.seo?.metaDescription || blog.description,
        images: blog.cover?.url ? [{ url: blog.cover.url }] : [],
        url: `https://iillestfindsagency.com/blog/${blog.slug}`,
      },
    };
  } catch (error) {
    console.error("Error fetching metadata:", error);
    return {};
  }
}

// ✅ Blog fetching helper
async function fetchBlog(slug: string): Promise<Blog | null> {
  try {
    const response = await axios.get<{ data: Blog[] }>(
      `${apiURL}/articles?populate=*`,
      {
        headers: { Authorization: `Bearer ${authToken}` },
      }
    );
    return response.data.data.find((b: Blog) => b.slug === slug) || null;
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
}

const BlogPage = async ({ params }: { params: { slug: string } }) => {
  const blog = await fetchBlog(params.slug);
  if (!blog) {
    return <div className="text-center text-red-500">Blog not found</div>;
  }

  return <BlogDetail blog={blog} />;
};
export default BlogPage;
