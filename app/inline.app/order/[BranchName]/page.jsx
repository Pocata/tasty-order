"use client";

import { useParams } from "next/navigation";

export default function () {
  const { BranchName } = useParams();
  const decodedBranchName = decodeURIComponent(BranchName);
  return (
    <div>
      <p>Here is {decodedBranchName} Oreder menu page</p>
    </div>
  );
}
