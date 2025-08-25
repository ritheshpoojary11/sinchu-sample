//authnetwork
import { adminSignInEndpoint } from '@/nadianalytics/network/urls';
import { NETWORK_METHOD, REST_API_TYPE } from '@/nadianalytics/network/SessionConst';
import API from '@/nadianalytics/network/ApiConfig';
export const AuthNetwork = {
  adminSignIn:  (payload) => ({
        method: NETWORK_METHOD.POST,
        url: `${adminSignInEndpoint}`,
        data: payload,
        restAPIType: REST_API_TYPE.AUTH
    }),
};
