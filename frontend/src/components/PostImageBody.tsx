interface PostImageBodyProps {
  content: string;
  imageUrl: string;
  imageAlt?: string;
}

export function PostImageBody({ content, imageUrl, imageAlt = "" }: PostImageBodyProps) {
  return (
    <div className="post-image-body">
      <p className="post-body">{content}</p>
      <img className="post-image-body__img" src={imageUrl} alt={imageAlt} loading="lazy" />
    </div>
  );
}
