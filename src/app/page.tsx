// import { useTRPC } from "@/trpc/client";
// import { useQuery } from "@tanstack/react-query";
import { Suspense } from "react";

import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { trpc, getQueryClient } from "@/trpc/server";

import { Client } from "./client";

const Page = async () => {
  // add trpc
  // const trpc = useTRPC();
  // trpc.createAI.queryOptions( {text : 1});

  // so if i make a mistake here in code
  // lets say trpc.createAII  this will give me
  // an error inside vs code, i will not need to wait
  // to see error and get 404
  // this is cool if you ask me

  // end to end typesafety

  // localhost:3000/api/create-ai?body={text : "hello"}
  // localhost:3000/api/create-ai?body={text : 1}  if i try this it will not work
  // there needs to be a type match ..
  // so even what i send as params will also break

  // const { data } = useQuery(trpc.createAI.queryOptions( {text : "1"}));
  // const data = await caller.createAI({text : "NIDZO SERVER"});
  // PREFETCHING USING TRPC
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(
    trpc.createAI.queryOptions({ text: "NIDZO PREFETCH" })
  );

  console.log("SERVER COMPONENT");
  // added comment for coderabbit to check if it's working 

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {/* <div>{JSON.stringify(data)}</div>; */}
      <Suspense fallback={<p>Loading...</p>}>
        <Client />
      </Suspense>
    </HydrationBoundary>
  );
};

export default Page;
