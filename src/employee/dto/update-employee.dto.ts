import { IsString, IsOptional } from 'class-validator';

/**
 * DTO (Data Transfer Object) para a atualização de um funcionário existente.
 * Usado na rota PUT /employee/:id.
 */
export class UpdateEmployeeDto {
    
    // O campo 'name' é opcional na atualização
    @IsOptional()
    @IsString({ message: 'O nome deve ser uma string.' })
    name?: string;

    // O campo 'role' é opcional na atualização
    @IsOptional()
    @IsString({ message: 'O cargo deve ser uma string.' })
    role?: string;
    
    // Você pode adicionar mais campos opcionais aqui.
}