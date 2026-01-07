import {ProjectProps} from "@/utils/projects.type"

export async function getDataProject(): Promise<ProjectProps> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/objects/695a7c436d538c4d2c7184c4?pretty=true&read_key=${process.env.READ_KEY}&depth=1&props=slug,title,metadata,type`
    );
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }
    return res.json();
  } catch (err) {
    throw new Error("Failed to fetch data");
  }
}