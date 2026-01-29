import { axios } from "@pipedream/platform";

export default defineComponent({
  props: {
    mindee: {
      type: "app",
      app: "mindee",
    }
  },
  async run({ steps, $ }) {    
    return await axios($, {
      method: "GET",
      url: `https://api-v2.mindee.net/v2/inferences/${this.mindee.$auth.job_id}`,
      headers: {
        "Authorization": `${this.mindee.$auth.api_key}`,
      },
    })
  },
})
