using System.Text;
using System.Text.Json;
using System.Net.Http.Headers;

namespace JesterTech.Server.HttpClients
{
    public class AiClient : IAiClient
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;

        
        public AiClient(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _configuration = configuration;
        }

        public async Task<string> GetAiResponseAsync(string prompt, CancellationToken cancellationToken)
        {
            var apiKey = _configuration["AiSettings:ApiKey"];
            if (string.IsNullOrEmpty(apiKey))
                throw new InvalidOperationException("AI service configuration is missing.");

            var requestBody = new
            {
                model = "openai/gpt-oss-120b",
                messages = new[] { new { role = "user", content = prompt } },
                temperature = 0.2
            };

            var jsonPayload = JsonSerializer.Serialize(requestBody);
            using var content = new StringContent(jsonPayload, Encoding.UTF8, "application/json");

            using var request = new HttpRequestMessage(HttpMethod.Post, "https://api.groq.com/openai/v1/chat/completions");
            request.Content = content;
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", apiKey);

            var response = await _httpClient.SendAsync(request, cancellationToken);

            if (!response.IsSuccessStatusCode)
            {
                var errorResponse = await response.Content.ReadAsStringAsync(cancellationToken);
                throw new HttpRequestException(
                    $"Groq API error {(int)response.StatusCode} ({response.ReasonPhrase}): {errorResponse}");
            }

            var responseString = await response.Content.ReadAsStringAsync(cancellationToken);
            using var doc = JsonDocument.Parse(responseString);

            var aiResponseText = doc.RootElement
                .GetProperty("choices")[0]
                .GetProperty("message")
                .GetProperty("content")
                .GetString();

            return aiResponseText?.Trim() ?? string.Empty;
        }
    }
}