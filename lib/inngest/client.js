import { Inngest } from "inngest";

export const inngest = new Inngest({id:"senseai" ,name:"SENSEAI",
    credentials: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
    },
  },
})