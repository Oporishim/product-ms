import { Controller, UsePipes } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { validationPipe } from 'src/pipes/GlobalValidation.pipe';

@Controller()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @MessagePattern({ cmd: 'product/create' })
  @UsePipes(validationPipe)
  create(@Payload() createProductDto: CreateProductDto) {
    return this.productService.create(createProductDto);
  }

  @MessagePattern({ cmd: 'product/findAll' })
  findAll() {
    return this.productService.findAll();
  }

  @MessagePattern({ cmd: 'product/findOne' })
  findOne(@Payload() id: string) {
    return this.productService.findOne(id);
  }

  @MessagePattern({ cmd: 'product/update' })
  @UsePipes(validationPipe)
  update(@Payload() updateProductDto: { id: string; data: UpdateProductDto }) {
    return this.productService.update(
      updateProductDto.id,
      updateProductDto.data,
    );
  }

  @MessagePattern({ cmd: 'product/remove' })
  remove(@Payload() id: string) {
    return this.productService.remove(id);
  }
}
