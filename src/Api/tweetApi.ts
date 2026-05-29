import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const tweetApi = createApi({
  reducerPath: "apiTweet",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://tweet-fetch-api.vercel.app/",

  }),
  tagTypes: ["Tweets"],
  endpoints: (builder) => ({
    //QUERY -> GET
    //MUTATION -> POST/PUT/DELETE
    GetTweets: builder.query({
      query: ({ userName,startDate,endDate }) => ({
        url: `twitter/user/${userName}`,
        method: "GET",
        params: {
           
            start_time: `${startDate}T00:00:00Z`,
            end_time: `${endDate}T23:59:59Z`,
        },
        
      })
      
    }),

   



  }),
});
export const { useGetTweetsQuery, useLazyGetTweetsQuery} = tweetApi;