//because error is rendered by browser when user trigger an error
'use client';

import { useEffect } from "react";

import React from 'react'

const Error = ({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) => {
  useEffect(() => {
    //Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={() => reset()}>
        Try again
      </button>
    </div>
  )
}

export default Error