import dynamic from "next/dynamic";
import { useState, useEffect, Dispatch, SetStateAction, useMemo } from "react";

import "react-quill/dist/quill.snow.css";
import Spinner from "./spinner";

interface EditorProps {
  value: string;
  setValue: Dispatch<SetStateAction<string>>;
}

export function Editor({ setValue, value }: EditorProps) {
  const [isMounted, setIsMounted] = useState(false);

  const ReactQuill = useMemo(
    () => dynamic(() => import("react-quill"), { ssr: false,loading:()=><Spinner/> }),
    []
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={setValue}
      preserveWhitespace
      placeholder="Type your content here."
    />
  );
}
