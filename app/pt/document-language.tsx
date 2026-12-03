"use client";

import { useEffect } from "react";

export default function DocumentLanguage() {
  useEffect(() => {
    document.documentElement.lang = "pt-MZ";

    return () => {
      document.documentElement.lang = "en";
    };
  }, []);

  return null;
}
