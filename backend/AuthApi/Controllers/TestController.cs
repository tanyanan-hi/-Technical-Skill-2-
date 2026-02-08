using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuthApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TestController : ControllerBase
{
    [Authorize]
    [HttpGet("secure")]
    public IActionResult Secure()
    {
        return Ok("JWT ผ่านแล้ว!!");
    }

    [HttpGet("public")]
    public IActionResult Public()
    {
        return Ok("ใครก็เรียกได้");
    }
}
