import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovDuexamApi implements ICredentialType {
        name = 'N8nDevApisetuGovDuexamApi';

        displayName = 'Apisetu Gov Duexam API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovDuexam/apisetu-gov-duexam.svg', dark: 'file:../nodes/ApisetuGovDuexam/apisetu-gov-duexam.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/duexam/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/duexam/v3',
                        description: 'The base URL of your Apisetu Gov Duexam API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
