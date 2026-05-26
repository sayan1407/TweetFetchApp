import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const token = "AAAAAAAAAAAAAAAAAAAAAM9c9gEAAAAAOmb%2B50WJDESaSmKTrNFUGN3sAXw%3DrPZwUL0km5dT2nQA8pNPrKQyfrZOVB14KJZaKNhrYE2TKEQ1v7"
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

    GetUserId: builder.query({
      query: ({userName }) => ({
        url: `twitter/user/${userName}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
        
      })
      
    })



  }),
});
export const { useGetTweetsQuery, useLazyGetTweetsQuery, useGetUserIdQuery, useLazyGetUserIdQuery } = tweetApi;