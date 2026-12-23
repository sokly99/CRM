using Crm.Application.Industries.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.Industries;

public class IndustryManager : IIndustryManager
    {
        private readonly IIndustryRepository _industryRepository;

        public IndustryManager(IIndustryRepository industryRepository)
        {
            _industryRepository = industryRepository;
        }
        public async Task<List<IndustryDto>> GetAll()
        {
            var industries = await _industryRepository.GetAll();

            return industries.Select(x => new IndustryDto
            {
                Id = x.Id,
                Name = x.Name,
                Status = x.Status,
                CreatedAt = x.CreatedAt,
                UpdatedAt = x.UpdatedAt
            }).ToList();
        }
        public async Task<IndustryDto?> GetById(int id, int tenantId)
        {
            var industry = await _industryRepository.GetById(id, tenantId);

            if (industry == null)
                return null;

            return new IndustryDto
            {
                Id = industry.Id,
                Name = industry.Name,
                Status = industry.Status,
                CreatedAt = industry.CreatedAt,
                UpdatedAt = industry.UpdatedAt
            };
        }

        public async Task<IndustryDto> Create(
            int tenantId,
            long? userId,
            CreateIndustryDto dto)
        {
            var industry = Industry.Create(
                tenantId,
                userId,
                dto.Name
            );

            await _industryRepository.Add(industry);
            await _industryRepository.SaveChange();

            return new IndustryDto
            {
                Id = industry.Id,
                Name = industry.Name,
                Status = industry.Status,
                CreatedAt = industry.CreatedAt,
                UpdatedAt = industry.UpdatedAt
            };
        }
        public async Task<bool> Update(int id, int tenantId, long? userId, UpdateIndustryDto dto)
        {
            var industry = await _industryRepository.GetById(id, tenantId);
            if  (industry == null) return false;

            // Update industry using domain method
            industry.Update(userId, dto.Name);
            // Save changes to PostgreSQL
            await _industryRepository.SaveChange();
            return true;
        }
        public async Task<bool> Enable(int id, int tenantId, long? userId)
        {
            return await _industryRepository.Enable(id, tenantId, userId);
        }
        public async Task<bool> Disable(int id, int tenantId, long? userId)
        {
            return await _industryRepository.Disable(id, tenantId, userId);
        }
        public async Task<bool> Delete(int id, long? userId)
        {
            return await _industryRepository.Delete(id, userId);
        }
    }