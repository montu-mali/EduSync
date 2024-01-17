import dynamic from "next/dynamic";
import { useState, useEffect, Dispatch, SetStateAction, useMemo } from "react";

import "react-quill/dist/quill.snow.css";
import Spinner from "./spinner";

interface EditorProps {
  index: number;
  content: string;
  handleValueChange: (index: number, value?: string, name?: string) => void;
}

export function Editor({ handleValueChange, content, index }: EditorProps) {
  const [isMounted, setIsMounted] = useState(false);

  const ReactQuill = useMemo(
    () =>
      dynamic(() => import("react-quill"), {
        ssr: false,
        loading: () => <Spinner />,
      }),
    []
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <ReactQuill
      // modules={[{}]}
      className="text-gray-500"
      theme="snow"
      value={content}
      onChange={(e) => handleValueChange(index, e)}
      preserveWhitespace
      placeholder="Type your content here."
    />
  );
}
