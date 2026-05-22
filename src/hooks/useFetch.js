import { useState, useEffect } from "react";

export function useFetch(asyncFn, deps = []) {
  return { data: null, loading: false, error: null };
}
