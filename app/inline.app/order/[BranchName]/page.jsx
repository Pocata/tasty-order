"use client";

import { useParams } from "next/navigation";

const blob = await put();

export default function () {
  const { BranchName } = useParams();
  const decodedBranchName = decodeURIComponent(BranchName);
  return (
    <div>
      <img src="" alt="" />
      <p>Here is {decodedBranchName} Oreder menu page</p>
    </div>
  );
}
