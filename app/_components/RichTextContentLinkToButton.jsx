import Link from "next/link";

export const RichTextContentLinkToButton = ({ href, buttonText }) => {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="button-hover inline-block rounded-full border border-[#DDAA97] px-8 py-2 capitalize no-underline transition duration-300 hover:shadow-2xl"
    >
      <span className="relative z-10">{buttonText}</span>
    </Link>
  );
};
