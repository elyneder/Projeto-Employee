import { IsString, IsNotEmpty } from 'class-validator';

/**
 * DTO (Data Transfer Object) para a criação de um novo funcionário.
 * Usado na rota POST /employee.
 */
export class CreateEmployeeDto {
    
    // O campo 'name' não pode ser vazio e deve ser uma string
    @IsNotEmpty({ message: 'O nome do funcionário é obrigatório.' })
    @IsString({ message: 'O nome deve ser uma string.' })
    name: string;

    // O campo 'role' não pode ser vazio e deve ser uma string
    @IsNotEmpty({ message: 'O cargo do funcionário é obrigatório.' })
    @IsString({ message: 'O cargo deve ser uma string.' })
    role: string;
    
    // Você pode adicionar mais campos conforme necessário.
}