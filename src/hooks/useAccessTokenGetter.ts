import { useAuth0 } from '@auth0/auth0-react';
import { useCallback } from 'react';

/** Stable function returning an Auth0 access token, for constructing API classes. */
export const useAccessTokenGetter = () => {
	const { getAccessTokenSilently } = useAuth0();

	return useCallback(async (): Promise<string> => {
		const token = await getAccessTokenSilently({});

		if (!token) {
			throw new Error('Unable to retrieve access token');
		}

		return token;
	}, [getAccessTokenSilently]);
};
