import { ApplicationConfig, inject } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { ApolloClient, InMemoryCache } from '@apollo/client/core';
import { HttpLink } from '@apollo/client/link/http';

import { routes } from './app.routes';

export const apolloClient = new ApolloClient({
  link: new HttpLink({
    uri: 'http://localhost:8080/graphql',
    fetch: fetch,
  }),
  cache: new InMemoryCache(),
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideRouter(routes),
  ],
};
