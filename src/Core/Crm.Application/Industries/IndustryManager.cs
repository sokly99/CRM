using Crm.Application.Common.Dtos;
using Crm.Application.Industries.Dtos;
using Crm.Domain.Entities;

namespace Crm.Application.Industries;

public class IndustryManager : IIndustryManager
    {
        private readonly IIndustryRepository _industryRepository;
        private int tenantId = 1;
        private long userId = 1;

        public IndustryManager(IIndustryRepository industryRepository)
        {
            _industryRepository = industryRepository;
        }
        public async Task<PagedResultDto<Industry>> ListIndustry(GetIndustryListInput input)
        {
            return await _industryRepository.ListIndustry(input);
        }
        public async Task<Industry?> GetById(int id)
        {
            return await _industryRepository.GetById(id);

        }

        public async Task<Industry?> Create(CreateIndustryDto input)
        {
            var industry = Industry.Create(tenantId, userId, input.Name);
            return await _industryRepository.Create(industry);
        }
        public async Task<Industry?> Update(int id, UpdateIndustryDto input)
        {
            var industry = await _industryRepository.GetById(id);
            if (industry == null) return null;
            industry.Update(userId, input.Name);
            return await _industryRepository.Update(industry);
        }
        public async Task<Industry?> Enable(int id)
        {
            var industry = await _industryRepository.GetById(id);
            if (industry == null) return null;
            industry.Enable(userId);
            return await _industryRepository.Update(industry);
        }
        public async Task<Industry?> Disable(int id)
        {
            var industry = await _industryRepository.GetById(id);
            if (industry == null) return null;
            industry.Disable(userId);

            return await _industryRepository.Update(industry);
        }
        public async Task<bool> Delete(int id)
        {
            return await _industryRepository.Delete(id, userId);
        }
    }