import { adminSignInEndpoint } from '@/nadianalytics/network/urls';
import { NETWORK_METHOD, REST_API_TYPE } from '@/nadianalytics/network/SessionConst';
import API from '@/nadianalytics/network/ApiConfig';
export const AuthNetwork = {
  adminSignIn: (data) =>
    API({
      url: adminSignInEndpoint,
      method: "POST",
      data,
      restAPIType: "AUTH",
      config: {},
    }),
};
