import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';

export function setupSwagger(app: INestApplication, globalPrefix: string): void {
  const configService = app.get(ConfigService);

  const config = new DocumentBuilder()
    .setTitle(configService.get<string>('SWAGGER_TITLE') || 'Tutorial Skeleton API')
    .setDescription(
      configService.get<string>('SWAGGER_DESCRIPTION') ||
        'Skeleton de tutorial para desenvolvimento de APIs com NestJS seguindo Arquitetura Limpa',
    )
    .setVersion(configService.get<string>('SWAGGER_VERSION') || '1.0')
    .addTag('Health', 'Endpoints de status da aplicação')
    .addTag('Tutorial', 'Endpoints do módulo tutorial')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth', // This name here is important for matching up with @ApiBearerAuth() in your controller!
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`${globalPrefix}/api-docs`, app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
    },
  });

  const port = configService.get<number>('PORT') || 3000;
  console.log(
    `📚 Swagger documentation available at: http://localhost:${port}/${globalPrefix}/api-docs`,
  );
}
